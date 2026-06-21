import type { Api as Shopify } from "@shopify/ui-extensions/purchase.checkout.block.render";
import type { IErrorCollector } from "./errorCollector";

interface IExperimentGenericConfig {
  isVisible?: boolean;
  debug?: boolean;
  preview?: {
    testName?: string;
    appLogo?: string;
  }
}

function uuidv4(): string {return (`${1e7}-${1e3}-${4e3}-${8e3}-${1e11}`).replace(/[018]/g, (c:string) => (+c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> +c / 4).toString(16))};

async function checkExperiment<T>(
  uuid:string,
  experiment_id:string,
  analytics:Shopify["analytics"],
  errorCollector:IErrorCollector,
  deployConfig:T
  ):Promise<T|undefined> {
    return deployConfig;
}

export {checkExperiment,uuidv4,IExperimentGenericConfig};
