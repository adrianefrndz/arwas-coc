import { useEffect, useState } from "react";
import { getCountFromServer } from "firebase/firestore";

import emailjs from "@emailjs/browser";
import {
  addDoc,
  collection,
  deleteDoc,
  getDocs,
  query,
  serverTimestamp,
  Timestamp,
  where,
} from "firebase/firestore";
import { db } from "../../firebase";

/* ===== COOLDOWN CONFIG ===== */
const VERIFY_COOLDOWN = 60 * 1000; // 1 minute
const RESUBSCRIBE_COOLDOWN = 5 * 60 * 1000; // 5 minutes

export default function EmailSignup() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"email" | "verify">("email");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [subscriberCount, setSubscriberCount] = useState<number | null>(null);

  /* ===== LOAD LOCALSTORAGE STATE ===== */
  useEffect(() => {
    const subscribedEmail = localStorage.getItem("subscribedEmail");
    if (subscribedEmail) {
      setSuccess(true);
    }

    fetchSubscriberCount();
  }, []);

  const fetchSubscriberCount = async () => {
    try {
      const coll = collection(db, "subscribers");
      const snapshot = await getCountFromServer(coll);
      setSubscriberCount(snapshot.data().count);
    } catch (err) {
      console.error("Failed to fetch subscriber count:", err);
    }
  };

  /* ===== HELPERS ===== */
  const generateCode = () =>
    Math.floor(100000 + Math.random() * 900000).toString();

  const canSendVerification = () => {
    const lastSent = localStorage.getItem("lastVerificationSentAt");
    if (!lastSent) return true;
    return Date.now() - Number(lastSent) > VERIFY_COOLDOWN;
  };

  const canResubscribe = () => {
    const lastUnsub = localStorage.getItem("lastUnsubscribedAt");
    if (!lastUnsub) return true;
    return Date.now() - Number(lastUnsub) > RESUBSCRIBE_COOLDOWN;
  };

  const isEmailSubscribed = async (email: string) => {
    const q = query(
      collection(db, "subscribers"),
      where("email", "==", email.toLowerCase())
    );
    const snap = await getDocs(q);
    return !snap.empty;
  };

  const sendEmail = async (verificationCode: string) => {
    return emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      { email, code: verificationCode },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );
  };

  /* ===== STEP 1: SEND CODE ===== */
  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    try {
      setLoading(true);
      setError("");

      if (!canResubscribe()) {
        setError(
          "You recently unsubscribed. Please wait a few minutes before subscribing again."
        );
        return;
      }

      if (!canSendVerification()) {
        setError("Please wait before requesting another code.");
        return;
      }

      const alreadySubscribed = await isEmailSubscribed(email);
      if (alreadySubscribed) {
        setError("This email is already subscribed.");
        return;
      }

      const verificationCode = generateCode();

      await addDoc(collection(db, "email_verifications"), {
        email: email.toLowerCase(),
        code: verificationCode,
        expiresAt: Timestamp.fromDate(new Date(Date.now() + 10 * 60 * 1000)),
        createdAt: serverTimestamp(),
      });

      await sendEmail(verificationCode);

      localStorage.setItem("lastVerificationSentAt", Date.now().toString());

      setStep("verify");
    } catch (err) {
      console.error(err);
      setError("Failed to send verification email.");
    } finally {
      setLoading(false);
    }
  };

  /* ===== STEP 2: VERIFY CODE ===== */
  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code) return;

    try {
      setLoading(true);
      setError("");

      const q = query(
        collection(db, "email_verifications"),
        where("email", "==", email.toLowerCase()),
        where("code", "==", code)
      );

      const snap = await getDocs(q);

      if (snap.empty) {
        setError("Invalid or expired verification code.");
        return;
      }

      await addDoc(collection(db, "subscribers"), {
        email: email.toLowerCase(),
        subscribedAt: serverTimestamp(),
      });
      fetchSubscriberCount();

      await deleteDoc(snap.docs[0].ref);

      localStorage.setItem("subscribedEmail", email.toLowerCase());

      setSuccess(true);
      setEmail("");
      setCode("");
      setStep("email");
    } catch (err) {
      console.error(err);
      setError("Verification failed.");
    } finally {
      setLoading(false);
    }
  };

  /* ===== UNSUBSCRIBE ===== */
  const handleUnsubscribe = async () => {
    const storedEmail = localStorage.getItem("subscribedEmail");
    if (!storedEmail) return;

    if (!confirm("Are you sure you want to unsubscribe?")) return;

    try {
      setLoading(true);
      setError("");

      const q = query(
        collection(db, "subscribers"),
        where("email", "==", storedEmail)
      );

      const snap = await getDocs(q);
      if (!snap.empty) {
        await deleteDoc(snap.docs[0].ref);
      }

      localStorage.removeItem("subscribedEmail");
      localStorage.setItem("lastUnsubscribedAt", Date.now().toString());
      fetchSubscriberCount();

      setSuccess(false);
      setEmail("");
      setCode("");
      setStep("email");
    } catch (err) {
      console.error(err);
      setError("Failed to unsubscribe.");
    } finally {
      setLoading(false);
    }
  };

  /* ===== UI ===== */
  return (
    <section className="bg-primary py-12 px-6 text-black">
      <div className="max-w-md mx-auto text-center px-4">
        <h2 className="text-lg md:text-2xl font-semibold mb-2">
          Receive Church Updates
        </h2>
        {subscriberCount !== null && (
          <p className="text-[8px] md:text-xs text-gray-600 mb-4">
            {subscriberCount} people already subscribed
          </p>
        )}

        {success ? (
          <div className="mt-4">
            <p className="text-green-700 text-sm mb-2">
              Successfully subscribed!
            </p>
            <button
              onClick={handleUnsubscribe}
              disabled={loading}
              className="text-red-600 underline text-xs">
              {loading ? "Processing..." : "Unsubscribe"}
            </button>
          </div>
        ) : (
          <>
            {step === "email" && (
              <form onSubmit={handleSendCode} className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className={`flex-1 px-4 py-2 text-[10px] text-xs rounded border ${
                    error ? "border-red-500" : "border-gray-300"
                  }`}
                  value={email}
                  required
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-black text-white px-4 py-2 text-[10px] md:text-xs rounded">
                  {loading ? "Sending..." : "Send Code"}
                </button>
              </form>
            )}

            {step === "verify" && (
              <form onSubmit={handleVerifyCode} className="mt-4 flex gap-2">
                <input
                  type="text"
                  placeholder="Enter verification code"
                  className="flex-1 px-4 py-2 text-xs rounded border"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-black text-white px-4 py-2 text-xs rounded">
                  {loading ? "Verifying..." : "Verify"}
                </button>
              </form>
            )}
          </>
        )}

        {error && <p className="mt-3 text-red-600 text-xs">{error}</p>}
      </div>
    </section>
  );
}
