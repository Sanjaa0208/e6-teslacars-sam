export default function SpecTable({ specs }: { specs: [string, string][] }) {
  return (
    <table className="mt-2 w-full border-collapse">
      <tbody>
        {specs.map(([label, value]) => (
          <tr key={label}>
            <td className="w-[45%] border-b border-line px-1 py-3.5 text-[15px] text-muted">{label}</td>
            <td className="border-b border-line px-1 py-3.5 text-[15px]">{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
