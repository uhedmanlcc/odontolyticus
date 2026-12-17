import "./DevPlaceholder.css";

type DevPlaceholderProps = {
	text: string;
	children?: React.ReactNode;
};

function DevPlaceholder({ text, children }: DevPlaceholderProps) {
	return (
		<div className="dev-placeholder" role="note">
			{text}
			{children}
		</div>
	);
}

export default DevPlaceholder;
