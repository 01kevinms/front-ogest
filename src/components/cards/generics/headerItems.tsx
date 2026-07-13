type HeaderItemProps = {
  title: string;
  value: string | number;
  description?: string;
  icon?: React.ReactNode;
  className?: string;
  color?: string;
};

export function HeaderItem({
  className,
  title,
  value,
  description,
  icon,
  color = "text-black",
}: HeaderItemProps) {
  return (
    <main className={` flex items-center gap-4 p-4 rounded-xl shadow-sm hover:shadow-md transition ${className ? className :"bg-white"}`}>
      {/* ICON */}
      {icon && (
        <div className="w-10 h-10 flex items-center justify-center rounded-lg">
          {icon}
        </div>
      )}

      {/* CONTENT */}
      <section className="flex flex-col">
        <h1 className="text-sm text-gray-500">{title}</h1>

        <p className={`text-xl font-semibold ${color}`}>{value}</p>

        {description && (
          <span className="text-xs text-gray-400">{description}</span>
        )}
      </section>
    </main>
  );
}