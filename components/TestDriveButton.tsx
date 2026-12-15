import { CAL_LINK, CAL_NAMESPACE } from "@/components/CalEmbed";

type Props = {
  /** Car model name, prefilled into the booking notes so you know which car was requested. */
  model: string;
  children: React.ReactNode;
};

export default function TestDriveButton({ model, children }: Props) {
  const config = {
    layout: "month_view",
    useSlotsViewOnSmallScreen: "true",
    notes: `Test drive: ${model}`,
    "metadata[model]": model,
  };
  return (
    <button
      type="button"
      data-cal-link={CAL_LINK}
      data-cal-namespace={CAL_NAMESPACE}
      data-cal-config={JSON.stringify(config)}
      className="min-w-[220px] cursor-pointer rounded-md bg-brand-blue px-5 py-[11px] text-center text-[14px] font-semibold text-white"
    >
      {children}
    </button>
  );
}
