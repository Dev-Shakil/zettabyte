import { useState, useCallback } from "react";

interface UsePaginationProps {
  totalItems: number;
  initialPage?: number;
  pageSize?: number;
}

export function usePagination({
  totalItems,
  initialPage = 1,
  pageSize = 10,
}: UsePaginationProps) {
  const [page, setPage] = useState(initialPage);
  const totalPages = Math.ceil(totalItems / pageSize);

  const nextPage = useCallback(() => {
    setPage((p) => Math.min(p + 1, totalPages));
  }, [totalPages]);

  const prevPage = useCallback(() => {
    setPage((p) => Math.max(p - 1, 1));
  }, []);

  const goToPage = useCallback(
    (p: number) => {
      const newPage = Math.max(1, Math.min(p, totalPages));
      setPage(newPage);
    },
    [totalPages]
  );

  return { page, totalPages, nextPage, prevPage, goToPage };
}
