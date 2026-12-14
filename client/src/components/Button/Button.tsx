import "./Button.css";

type ButtonProps = {
	children?: React.ReactNode;
	onClick?: () => void;
	variant?: "primary" | "secondary" | "danger" | "transparent";
	type?: "button" | "submit" | "reset";
};

function Button({ children, onClick, type = "button", variant = "primary" }: ButtonProps) {
	return (
		<button className={`button button--${variant}`} onClick={onClick} type={type}>
			{children}
		</button>
	);
}

export default Button;
