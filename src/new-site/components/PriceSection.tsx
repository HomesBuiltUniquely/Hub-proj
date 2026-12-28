import { getPrices } from "@/new-site/lib/settings";

// Price tables and payment stages on the four cost pages.
// Every number comes from content/new-site/settings/prices.json (editable in the admin screen), so a price is changed in one place.

const leadStyle = { maxWidth: "70ch", marginBottom: 16 };

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="tbl fit">
      <table>
        <thead>
          <tr>
            {head.map((cell) => (
              <th key={cell}>{cell}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const TIERS = ["Essential", "Premium", "Luxe"];

export default function PriceSection({ page }: { page: "fullHome" | "kitchen" | "wardrobe" | "cost" }) {
  const p = getPrices();
  const tiers = (t: { essential: string; premium: string; luxe: string }) => [t.essential, t.premium, t.luxe];

  const homes = <Table head={["Home", ...TIERS]} rows={p.homes.map((h) => [h.home, ...tiers(h)])} />;
  const kitchen = <Table head={["Modular kitchen", ...TIERS]} rows={[["Typical price", ...tiers(p.kitchen)]]} />;
  const wardrobe = <Table head={["Wardrobe", ...TIERS]} rows={[["Price per sq ft", ...tiers(p.wardrobe)]]} />;
  const note = (
    <p className="small" style={{ marginTop: 10 }}>
      {p.note}
    </p>
  );
  const scope = (
    <>
      <h3 className="tblh">What each tier covers</h3>
      <Table head={["Tier", "What it covers"]} rows={p.scope.map((s) => [s.tier, s.covers])} />
    </>
  );

  return (
    <>
      <h3 className="tblh">{p.pages[page].heading}</h3>
      <p className="lead answer-lead" style={leadStyle}>
        {p.pages[page].lead}
      </p>
      {page === "fullHome" && (
        <>
          {homes}
          {note}
          {scope}
        </>
      )}
      {page === "kitchen" && (
        <>
          {kitchen}
          {note}
        </>
      )}
      {page === "wardrobe" && (
        <>
          {wardrobe}
          {note}
        </>
      )}
      {page === "cost" && (
        <>
          {homes}
          <h3 className="tblh">Modular kitchen and wardrobe prices</h3>
          {kitchen}
          {wardrobe}
          {note}
          {scope}
        </>
      )}
      <h3 className="tblh">Payment linked to every stage</h3>
      <p className="lead" style={leadStyle}>
        {p.payment.lead}
      </p>
      <Table head={["Stage", "When", "Share"]} rows={p.payment.stages.map((s, i) => [String(i + 1), s.when, s.share])} />
    </>
  );
}
