export interface EventRun {
  id: string;
  title: string;
  category: string;
  status: string;
  statusColor: {
    bg: string;
    text: string;
  };
  distance: string;
  date: string;
  location: string;
  deadline: string;
  price: number;
  poster: string;
}
