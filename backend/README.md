# Sync backend

Deploy (replace the parameters with your own values):

```bash
aws cloudformation deploy --region us-east-1 --stack-name certprep-sync \
  --template-file sync-stack.yaml --capabilities CAPABILITY_IAM \
  --parameter-overrides SiteOrigin=https://your-site.example.com AdminEmail=you@example.com AllowedEmailDomain=example.com
```

Then copy the stack outputs `UserPoolClientId` and `ApiUrl` into `CFG` in every `sync.js` and `mascot.js`.
Invite users with `aws cognito-idp admin-create-user` (accounts are invite-only).
The study buddy function is in `mascot/index.py`; the template says how to deploy it.

`node sync-merge-test.js` tests the merge rules in `sync.js`.
