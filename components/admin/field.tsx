type FieldProps = {
  label: string;
  name: string;
  defaultValue?: string;
  type?: string;
  required?: boolean;
  textarea?: boolean;
};

export function Field({ label, name, defaultValue, type = "text", required, textarea }: FieldProps) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-navy-950">
      {label}
      {textarea ? (
        <textarea name={name} defaultValue={defaultValue} required={required} rows={4} className="border border-slate-200 bg-white px-4 py-3 font-normal text-slate-700 outline-none focus:border-skybrand" />
      ) : (
        <input name={name} type={type} defaultValue={defaultValue} required={required} className="border border-slate-200 bg-white px-4 py-3 font-normal text-slate-700 outline-none focus:border-skybrand" />
      )}
    </label>
  );
}
