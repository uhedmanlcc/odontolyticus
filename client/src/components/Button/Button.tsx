import "./Button.css";

type ButtonProps = {
	children?: React.ReactNode;
	onClick?: () => void;
	variant?: "primary" | "secondary" | "danger";
};

function Button({ children, onClick, variant = "primary" }: ButtonProps) {
	return (
		<button className={`button button--${variant}`} onClick={onClick}>
			{children}
		</button>
	);
}

export default Button;
