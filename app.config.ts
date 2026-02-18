import "dotenv/config";

export default ({ config }: any) => {
  return {
    ...config,
    extra: {
      appEnv: process.env.APP_ENV,
      apiKey: process.env.API_KEY
    },
    plugins: [
    "@react-native-community/datetimepicker"
    ]
  }
}