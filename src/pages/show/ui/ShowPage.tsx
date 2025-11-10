import { Container, Grid } from '@radix-ui/themes';
import { useParams } from 'react-router-dom';
import { BackButton, ShowApiError, ShowLoadingView, ShowNotAvailableView } from '..';
import { ShowDetailsGrid } from '../../../features/show/ui/details/ShowDetailsGrid';
import { ShowHeroSection } from '../../../features/show/ui/hero/ShowHeroSection';
import { ShowScheduleCard } from '../../../features/show/ui/schedule/ShowScheduleCard';
import { ShowSummary } from '../../../features/show/ui/summary/ShowSummary';
import { getErrorMessage } from '../../../lib/errors';
import { useGetShowQuery } from '../../../shared/api/showsApi';
import type { CustomError } from '../../../shared/types/apiTypes';

export default function ShowPage() {
  const { id } = useParams<{ id: string }>();

  if (!id || isNaN(Number(id))) {
    return <ShowNotAvailableView />;
  }

  const {
    data: show,
    isError,
    error,
    isLoading,
    isFetching,
    refetch,
  } = useGetShowQuery(parseInt(id, 10));

  if (isLoading) {
    return <ShowLoadingView />;
  }

  if (isError) {
    const errorMessage = getErrorMessage(error as CustomError);

    return (
      <ShowApiError
        isFetching={isFetching}
        onRefetch={() => refetch()}
        errorMessage={errorMessage}
      />
    );
  }

  if (!show) {
    return <ShowNotAvailableView />;
  }

  return (
    <Container size="3" py="4">
      <BackButton />

      <ShowHeroSection show={show} />

      <Grid columns={{ initial: '1', sm: '2fr 1fr' }} gap="4">
        <ShowSummary show={show} />
        <ShowScheduleCard show={show} />
      </Grid>

      <ShowDetailsGrid show={show} />
    </Container>
  );
}
