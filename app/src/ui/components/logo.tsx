import { getAssetPathFromID } from "@/contants";
import { File } from "@/lib/lib";
import { Link } from "@/ui/components/components";

export default function Logo(props: {
  responsive?: boolean;
  mobileLogo: File;
  desktopLogo: File;
}) {
  return (
    <Link noUnderline className="w-12 md:w-[240px]" href="/">
      <img
        className={`w-full max-w-52 object-center ${
          !!props.responsive ? "md:block hidden" : "block"
        }`}
        src={getAssetPathFromID(props.desktopLogo.id, { quality: 50 })}
        alt={props.desktopLogo.title ?? ""}
      />
      {!!props.responsive && (
        <img
          className="w-12 object-center block md:hidden"
          src={getAssetPathFromID(props.mobileLogo.id)}
          alt={props.mobileLogo.title ?? ""}
        />
      )}
    </Link>
  );
}
