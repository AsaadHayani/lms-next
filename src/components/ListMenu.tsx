"use client";
import { CONSTANTS, axiosClient, useMutation } from "@/exports";
import { QueryObserverResult, useQueryClient } from "@tanstack/react-query";
import { Trash2, X } from "lucide-react";
import { useState } from "react";

interface ListMenuProps {
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  data: any[];
}

const ListMenu = ({ data, setOpen }: ListMenuProps) => {
  const [favoriteId, setFavoriteId] = useState<{ _id: string } | null>(null);

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: async () => {
      const { data } = await axiosClient.patch(
        `${CONSTANTS.COURSES}/${favoriteId?._id}`,
        {
          is_favorite: false,
        }
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [CONSTANTS.FAVORITES],
      });

      queryClient.invalidateQueries({
        queryKey: [CONSTANTS.COURSES],
      });
    },
  });

  return (
    <div
      onClick={() => setOpen(false)}
      className="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="z-50 space-y-4 fixed right-0 top-0 w-72 h-full bg-gradient p-4"
      >
        <div className="flex justify-between items-center">
          <h2 className="text-lg">Saved Courses</h2>
          <button
            onClick={() => setOpen(false)}
            className="border-2 text-white"
            style={{ borderRadius: 50, padding: 5 }}
          >
            <X />
          </button>
        </div>
        {
          <ul className="space-y-3">
            {data.length === 0 ? (
              <h2 className="text-lg text-center">No Saved Courses</h2>
            ) : (
              data.map(({ _id, name }) => (
                <li
                  key={_id}
                  className="p-2 bg-white rounded-md flex justify-between items-center"
                >
                  <span className="text-gradient">{name}</span>
                  <button
                    onClick={() => {
                      setFavoriteId({ _id });
                      mutation.mutate();
                    }}
                    className="text-red-600"
                  >
                    <Trash2 />
                  </button>
                </li>
              ))
            )}
          </ul>
        }
      </div>
    </div>
  );
};

export default ListMenu;
