import { Toolkit } from "actions-toolkit";
import { createAnIssue } from "./action";
import { validateSubscription } from './subscription';

Toolkit.run(
  async (tools: Toolkit) => {
    await validateSubscription();
    return createAnIssue(tools);
  },
  {
    secrets: ["GITHUB_TOKEN"],
  }
);
