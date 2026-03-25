const BlurCircle = ({
  top = "auto",
  bottom = "auto",
  left = "auto",
  right = "auto",
  color = "bg-primary/30"
}) => {
  return (
    <div
      className={`absolute -z-50 h-58 w-58 aspect-square rounded-full blur-3xl ${color}`}
      style={{ top, bottom, left, right }}
    ></div>
  );
};

export default BlurCircle;