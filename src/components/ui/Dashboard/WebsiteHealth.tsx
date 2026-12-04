





interface websiteHealthProps {
    label: string,
    color: string,
    value: number,
    percentage: number | string,
}


const healthMetrics: websiteHealthProps[] = [
  {
    label: "Good",
    color: "bg-success",
    value: 12,
    percentage: "(60%)",
  },
  {
    label: "Needs Work",
    color: "bg-warning",
    value: 6,
    percentage: "(30%)",
  },
  {
    label: "Critical",
    color: "bg-danger",
    value: 2,
    percentage: "(10%)",
  },
]







export default function WebsiteHealth() {
  return (
    <div className="bg-surface w-full p-5 border border-border rounded-2xl flex flex-col gap-5">
      <h2 className="text-xl font-semibold">Website Health</h2>

      {/* 2 cols on Mobile, 1 col on Tablet (md), 2 cols on Desktop (lg) */}
      <div className="grid grid-cols-2 md:grid-cols-1 lg:grid-cols-2 items-center gap-4 w-full">
        
        {/* Left Half: Health Ring centered in its grid column */}
        <div className="justify-self-center w-32 h-32 rounded-full border-12 border-primary border-t-danger flex flex-col justify-center items-center text-center px-2">
          <p className="text-3xl font-bold leading-none">83%</p>
          <h3 className="hidden lg:block text-[10px] text-text-secondary mt-1">
            Overall Health Score
          </h3>
        </div>

        {/* Right Half (or Bottom on Tablet): Stacked Legend Rows */}
        <div className="flex flex-col gap-3 w-full">

            {/* Alerts grid: colored dot. Label and values. */}
            {healthMetrics.map((healthMetric) => (
                <div key={healthMetric.label} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2.5">
              <div className={`${healthMetric.color} w-2.5 h-2.5 rounded-full shrink-0`}></div>
              <p className="text-text-secondary">{healthMetric.label}</p>
            </div>
            <div className="flex items-center gap-1 tabular-nums">
              <p className="font-medium">{healthMetric.value}</p>
              <p className="hidden sm:inline md:hidden lg:inline text-text-secondary">{healthMetric.percentage}</p>
            </div>
          </div>
            ))}

        </div>

      </div>
    </div>
  );
}