import type { ComponentProps } from "react";
import "./Details.css";

function Details({ children }: ComponentProps<"dl">) {
	return <dl className="details">{children}</dl>;
}

export default Details;
