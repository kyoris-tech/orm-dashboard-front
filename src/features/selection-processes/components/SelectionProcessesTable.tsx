'use client';

import { useMemo, useState } from 'react';
import { Kanban } from 'lucide-react';
import {
  createColumnHelper,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { DataTable } from '@/components/ui/DataTable';
import { Pagination } from '@/components/ui/Pagination';
import { Badge } from '@/components/ui/Badge';
import { formatDate } from '@/lib/utils/date';
import { useSelectionProcessesQuery } from '../hooks/use-selection-processes-query';
import { SelectionProcessDrawer } from './SelectionProcessDrawer';
import { SelectionProcessBoard } from './SelectionProcessBoard';
import {
  SELECTION_PROCESS_STATUS_LABELS,
  SELECTION_PROCESS_STATUS_TONES,
} from '../labels';
import type { SelectionProcessSummary } from '@/types/selection-process';
import { usePagination } from '@/lib/hooks/use-pagination';
import { Spinner } from '@/components/ui/Spinner';

const columnHelper = createColumnHelper<SelectionProcessSummary>();

function buildColumns(onOpenBoard: (processId: string) => void) {
  return [
    columnHelper.accessor('name', { header: 'Nome' }),
    columnHelper.accessor((row) => row._count.candidates, {
      id: 'candidateCount',
      header: 'Candidatos',
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor((row) => row.jobOpening?.title, {
      id: 'jobOpening',
      header: 'Vaga',
      cell: (info) => info.getValue() ?? 'N/A',
    }),
    columnHelper.accessor('status', {
      header: 'Status',
      cell: (info) => (
        <Badge tone={SELECTION_PROCESS_STATUS_TONES[info.getValue()]}>
          {SELECTION_PROCESS_STATUS_LABELS[info.getValue()]}
        </Badge>
      ),
    }),
    columnHelper.accessor('createdAt', {
      header: 'Criado em',
      cell: (info) => formatDate(info.getValue()),
    }),
    columnHelper.display({
      id: 'actions',
      header: 'Ação',
      cell: (info) => (
        <button
          type="button"
          title="Abrir quadro do processo"
          aria-label={`Abrir quadro do processo ${info.row.original.name}`}
          onClick={(event) => {
            event.stopPropagation();
            onOpenBoard(info.row.original.id);
          }}
          className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-dark cursor-pointer"
        >
          <Kanban size={16} />
          Quadro
        </button>
      ),
    }),
  ];
}

export function SelectionProcessesTable() {
  const { page, pageSize, setPage, setPageSize } = usePagination();
  const selectionProcessesQuery = useSelectionProcessesQuery({
    page,
    pageSize,
  });
  const [selectedProcessId, setSelectedProcessId] = useState<string | null>(
    null,
  );
  const [boardProcessId, setBoardProcessId] = useState<string | null>(null);
  const columns = useMemo(() => buildColumns(setBoardProcessId), []);

  const data = useMemo(
    () => selectionProcessesQuery.data?.data ?? [],
    [selectionProcessesQuery.data],
  );
  const pagination = selectionProcessesQuery.data?.pagination;

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (selectionProcessesQuery.isLoading) {
    return <Spinner size={28} className="h-[20rem]" />;
  }

  return (
    <div className="w-full min-h-[300px] relative overflow-x-auto">
      <DataTable
        table={table}
        isError={selectionProcessesQuery.isError}
        errorMessage="Não foi possível carregar os processos seletivos."
        emptyMessage="Nenhum processo seletivo aberto ainda. Selecione candidatos em Analisar Candidatos para abrir o primeiro."
        onRowClick={(row) => setSelectedProcessId(row.id)}
      />

      {pagination && (
        <Pagination
          currentPage={pagination.page}
          totalPages={pagination.totalPages}
          onPageChange={setPage}
          pageSize={pageSize}
          onPageSizeChange={setPageSize}
          totalLabel={`${pagination.totalItems} processo(s)`}
        />
      )}

      <SelectionProcessDrawer
        processId={selectedProcessId}
        onClose={() => setSelectedProcessId(null)}
      />

      <SelectionProcessBoard
        processId={boardProcessId}
        onClose={() => setBoardProcessId(null)}
      />
    </div>
  );
}
