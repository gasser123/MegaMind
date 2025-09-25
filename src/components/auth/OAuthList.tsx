import OAuthForm from "./OAuthForm";

const OAuthList = (props: {
  providerMap: {
    id: string;
    name: string;
  }[];
  searchParams: { callbackUrl: string | undefined };
}) => {
  const { providerMap, searchParams } = props;
  return (
    <div className="space-y-3">
      {Object.values(providerMap).map((provider) => (
        <OAuthForm
          key={provider.id}
          provider={provider}
          searchParams={searchParams}
        />
      ))}
    </div>
  );
};

export default OAuthList;
