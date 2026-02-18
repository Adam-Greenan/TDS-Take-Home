import "dotenv/config";

export default ({ config }: any) => {
  return {
    ...config,
    extra: {
      appEnv: process.env.APP_ENV
    },
    plugins: [
    "@react-native-community/datetimepicker"
    ]
  }
}