"use client";

type Props = {
  action: () => Promise<void>;
  title: string;
  disabled?: boolean;
  className?: string;
};

/** Delete form that asks for confirmation first. */
export default function DeleteButton({ action, title, disabled, className = "" }: Props) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(`«${title}» картыг устгах уу? Буцаах боломжгүй.`)) e.preventDefault();
      }}
    >
      <button type="submit" disabled={disabled} className={`${className} text-brand-red`}>
        Устгах
      </button>
    </form>
  );
}
