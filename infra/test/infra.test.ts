import { readFileSync } from "node:fs";
import * as cdk from "aws-cdk-lib";
import { Template } from "aws-cdk-lib/assertions";
import { expect, test } from "vitest";
import { createStacks } from "../lib/app";

const { context } = JSON.parse(readFileSync("cdk.json", "utf8"));

const stacks = createStacks(new cdk.App({ context }), {
  account: "123456789012",
  region: "ap-northeast-1",
});

test.each(Object.entries(stacks))("%s", (_, stack) => {
  expect(Template.fromStack(stack).toJSON()).toMatchSnapshot();
});
