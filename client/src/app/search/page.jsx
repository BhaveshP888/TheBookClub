import { Suspense } from 'react';
import SearchResults from '@/components/SearchResults';
import Loading from './loading';

async function SearchPage(props) {
    const searchParams = await props.searchParams;
  return (
    <div className="container mx-auto px-4 py-8">
      <Suspense fallback={<Loading />}>
        <SearchResults query={searchParams.q} />
      </Suspense>
    </div>
  );
}

export default SearchPage;