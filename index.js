const AWS = require("aws-sdk");

const s3 = new AWS.S3({
  endpoint: `http://${process.env.LOCALSTACK_HOSTNAME}:4566`, // ポイント：LocalStackのエンドポイント
  s3ForcePathStyle: true,
});

exports.handler = async () => {
  const params = {
    Bucket: "mybucket",
    Key: "test.txt",
  };

  const data = await s3.getObject(params).promise();
  const body = data.Body.toString("utf-8");

  return {
    message: "S3から読み取り成功",
    content: body,
  };
};
