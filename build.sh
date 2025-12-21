docker build \
  --build-arg GITHUB_SHA=$(git rev-parse HEAD) \
  --build-arg GITHUB_REF=0.1.16 \
  -t registry.atalink.com:10443/devops/duyet/clickhouse-monitoring:0.1.16-atalink.2 \
  .
