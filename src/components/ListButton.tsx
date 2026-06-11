"use client";
import { axiosClient, CONSTANTS, ListMenu, useQuery } from "@/exports";
import { ListChecks } from "lucide-react";
import { useState } from "react";

const ListButton = () => {
  const [open, setOpen] = useState(false);

  const { data, refetch } = useQuery<any[]>({
    queryKey: [CONSTANTS.FAVORITES],
    queryFn: async () => {
      const { data } = await axiosClient.get(CONSTANTS.FAVORITES);
      return data;
    },
  });

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="relative border border-white"
        style={{ borderRadius: 50, padding: 10 }}
      >
        <ListChecks color="white" />
        <span className="-right-2 -top-2 absolute bg-red-500 px-1.5 rounded-full text-white">
          {data?.length}
        </span>
      </button>

      {open && <ListMenu {...{ data: data ?? [], refetch, setOpen }} />}
    </>
  );
};

export default ListButton;
