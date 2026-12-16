import "./Button.css";

type ButtonProps = {
	children?: React.ReactNode;
	onClick?: () => void;
	disabled?: boolean;
	variant?: "primary" | "secondary" | "danger" | "transparent";
	type?: "button" | "submit" | "reset";
};

function Button({
	children,
	onClick,
	disabled,
	type = "button",
	variant = "primary",
}: ButtonProps) {
	return (
		<button
			className={`button button--${variant}`}
			onClick={onClick}
			type={type}
			disabled={disabled}
		>
			{children}
		</button>
	);
}

export default Button;
