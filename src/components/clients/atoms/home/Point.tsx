interface PointProps {
  active: boolean;
}

const Point = ({ active }: PointProps) => {
  return (
    <div
      className={`absolute left-[50%] top-0 h-3 w-3 translate-x-[-50%] rounded-full ${
        active ? "bg-cyan-500" : "bg-gray-300 opacity-50"
      }`}
    ></div>
  );
};

export default Point;
