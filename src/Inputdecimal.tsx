import { ReactElement, createElement } from "react";
import { HelloWorldSample } from "./components/HelloWorldSample";

import { InputdecimalContainerProps } from "../typings/InputdecimalProps";

import "./ui/Inputdecimal.css";

export function Inputdecimal({ sampleText }: InputdecimalContainerProps): ReactElement {
    return <HelloWorldSample sampleText={sampleText ? sampleText : "World"} />;
}
