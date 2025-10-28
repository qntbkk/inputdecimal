import { ReactElement, createElement } from "react";
import { HelloWorldSample } from "./components/HelloWorldSample";
import { InputdecimalPreviewProps } from "../typings/InputdecimalProps";

export function preview({ sampleText }: InputdecimalPreviewProps): ReactElement {
    return <HelloWorldSample sampleText={sampleText} />;
}

export function getPreviewCss(): string {
    return require("./ui/Inputdecimal.css");
}
