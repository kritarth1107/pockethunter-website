export function AnimatedList({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="alist">
      {items.map((item, i) => (
        <li key={item.title} style={{ animationDelay: `${i * 90}ms` }}>
          <strong>{item.title}</strong>
          <span>{item.text}</span>
        </li>
      ))}
    </ul>
  );
}
