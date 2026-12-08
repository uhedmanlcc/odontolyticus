type DevPlaceholderProps = {
  text: string;
};

function DevPlaceholder({ text }: DevPlaceholderProps) {
  return (
    <div className="dev-placeholder" role="note">
      {text}
    </div>
  );
}

export default DevPlaceholder;
