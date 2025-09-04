"use client";

import { Paths } from "@/contants";
import {
  CircularProgress,
  useDialogControls,
} from "@/ui/components/components";
import { useEffect, useState } from "react";
import { useAuthState } from "@/ui/logic/auth";
import { FaBookmark, FaRegBookmark } from "react-icons/fa";
import { useAPI } from "@/ui/logic/api";
import { twMerge } from "tailwind-merge";
import style_constants from "@/../style_constants";
import { MdBookmarkBorder, MdOutlineBookmark } from "react-icons/md";

const Share = (props: { url: string }) => {
  const { openDialog } = useDialogControls({
    id: Paths.DIALOG_ID.SHARE_PRODUCT,
  });
  return (
    <img
      alt="Share icon"
      onClick={() => openDialog(props.url)}
      src={Paths.ICONS.SHARE}
      className="size-8 p-1.5 rounded-md border border-black justify-center items-center gap-1 inline-flex outline outline-1 hover:bg-button-focus cursor-pointer"
    />
  );
};

export const Bookmark = (props: { productId: number }) => {
  const [isBookmarked, setBookmarkedState] = useState<boolean>(false);
  const [isLoading, setLoadingState] = useState<boolean>(true);
  const { setBookmark, getBookmark } = useAPI();
  const { openDialog } = useDialogControls<void>({ id: Paths.DIALOG_ID.LOGIN });
  const authState = useAuthState();

  const handleClick = () => {
    if (!authState.user) {
      openDialog();
      return;
    }
    if (isLoading) return;
    setLoadingState(true);
    setBookmark({ productId: props.productId, state: !isBookmarked })
      .then((e) => setBookmarkedState(e))
      .then((_) => setLoadingState(false))
      .catch((e) => {
        console.error("> Error occured: ", JSON.stringify(e, null, 2));
        setLoadingState(false);
      });
  };

  useEffect(() => {
    if (!authState.user) {
      setBookmarkedState(false);
      setLoadingState(false);
      return;
    }
    getBookmark({ productId: props.productId }).then((e) => {
      setBookmarkedState(e);
      setLoadingState(false);
    });
  }, []);

  const Component = isBookmarked ? MdOutlineBookmark : MdBookmarkBorder;

  return (
    <Component
      className={twMerge(
        "outline outline-1 rounded-md p-1.5 size-8",
        isLoading
          ? "opacity-30"
          : "opacity-100 cursor-pointer hover:bg-button-focus "
      )}
      onClick={handleClick}
      strokeWidth={0}
      color={isBookmarked ? style_constants.colors.primary : "black"}
    />
  );
};

export { Share };
