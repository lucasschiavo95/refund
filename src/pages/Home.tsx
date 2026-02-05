import { RefundsList } from "../contexts/refunds/components/refunds-list";
import { Pagination } from "../components/pagination";

import { RefundsSearch } from "../contexts/refunds/components/refunds-search";

export default function Home() {
  return (
    <section className="p-10 bg-gray-500 flex flex-col gap-6 rounded-2xl max-w-[1082px] mx-auto">
      <h1 className="font-bold text-xl">Solicitações</h1>

      <RefundsSearch />

      <div className="w-full h-px bg-gray-400" />

      <RefundsList />

      <Pagination />
    </section>
  );
}
