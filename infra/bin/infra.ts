#!/usr/bin/env node
import * as cdk from "aws-cdk-lib";
import { createStacks } from "../lib/app";

createStacks(new cdk.App(), {
  account: process.env.CDK_DEFAULT_ACCOUNT,
  region: process.env.CDK_DEFAULT_REGION,
});
