module.exports = ({ config }) => {
  const isDevelopment = process.env.APP_VARIANT === "development";
  const plugins = [
    ...config.plugins,
    ["expo-dev-client", { addGeneratedScheme: isDevelopment }],
  ];

  if (!isDevelopment) {
    return { ...config, plugins };
  }

  return {
    ...config,
    name: `${config.name} (Dev)`,
    android: {
      ...config.android,
      package: `${config.android.package}.dev`,
    },
    plugins,
  };
};
