import { ReactElement, createElement } from "react";
import { TbnInputDecimalPreviewProps } from "../typings/TbnInputDecimalProps";

export function preview({  }: TbnInputDecimalPreviewProps): ReactElement {
    return <div></div>;
}

export function getPreviewCss(): string {
    return require("./ui/TbnInputDecimal.css");
}
