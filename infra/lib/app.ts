import * as cdk from "aws-cdk-lib";
import { InfraStack } from "./infra-stack";
import { DomainStack } from "./domain-stack";
import { CertificateStack } from "./certificate-stack";

export function createStacks(app: cdk.App, env: cdk.Environment) {
  cdk.Tags.of(app).add("project", "JSONPathOnlineEvaluator");

  const zoneName = "jsonpath.com";
  const domainName = "jsonpath.com";

  const domainStack = new DomainStack(
    app,
    "JSONPathOnlineEvaluatorDomainStack",
    {
      zoneName,
      env: { account: env.account, region: "us-east-1" },
      crossRegionReferences: true,
    }
  );

  const certificateStack = new CertificateStack(
    app,
    "JSONPathOnlineEvaluatorCertificateStack",
    {
      hostedZone: domainStack.hostedZone,
      domainName,
      env: { account: env.account, region: "us-east-1" },
      crossRegionReferences: true,
    }
  );

  const infraStack = new InfraStack(app, "JSONPathOnlineEvaluatorInfraStack", {
    hostedZone: domainStack.hostedZone,
    domainName,
    certificate: certificateStack.certificate,
    env,
    crossRegionReferences: true,
  });

  return { domainStack, certificateStack, infraStack };
}
