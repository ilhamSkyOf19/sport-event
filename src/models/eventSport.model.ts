export interface EventSport {
  id: string;
  title: string;
  category: number;
  cabor: string;
  status: number;
  statusColor: {
    bg: string;
    text: string;
  };
  distance?: number[];
  date: string;
  location: string;
  deadline: string;
  price: number;
  poster: string;
}
