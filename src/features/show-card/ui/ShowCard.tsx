import type { Show } from '../../../entities/Show';

type ShowCardProps = {
  show: Show;
};

export default function ShowCard({ show }: ShowCardProps) {
  /* <Link to={ROUTES.SHOW_DETAILS(show.id)}>{show.name}</Link> */

  return <article>{show.name}</article>;
}
