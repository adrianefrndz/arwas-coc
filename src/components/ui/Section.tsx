type Props = { children: React.ReactNode; className?: string; id?: string };

export default function Section({ children, className }: Props) {
  return <section className={`py-16 ${className ?? ""}`}>{children}</section>;
}
