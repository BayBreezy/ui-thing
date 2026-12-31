import componentApi from "./component-api";

/** Props, events, slots and exposed members of each `.vue` file of a registry component. */
export function getComponentApi(component: { files?: Array<{ fileName: string }> }) {
  return (component.files ?? []).flatMap((file) => componentApi[file.fileName] ?? []);
}
