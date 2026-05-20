interface ProductPageShellProps {
  title: string;
  description: string;
  apiBase: string;
}

export function ProductPageShell({
  title,
  description,
  apiBase,
}: ProductPageShellProps) {
  return (
    <div>
      <h1 className="text-2xl font-bold text-zd-teal-dark">{title}</h1>
      <p className="mt-2 max-w-2xl text-sm text-zd-muted">{description}</p>
      <div className="mt-8 rounded-lg border border-zd-border bg-zd-gray/50 p-6">
        <p className="text-sm text-zd-teal-dark">
          API endpoint: <code className="font-mono text-xs">{apiBase}</code>
        </p>
        <p className="mt-3 text-sm text-zd-muted">
          Use this module from the admin sidebar or integrate with your API client.
          All requests require <code className="text-xs">Authorization</code> and{" "}
          <code className="text-xs">X-Tenant-Id</code> headers.
        </p>
      </div>
    </div>
  );
}
