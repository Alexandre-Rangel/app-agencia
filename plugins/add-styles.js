const { withAndroidStyles } = require('@expo/config-plugins');

module.exports = function withCustomAppTheme(config) {
  return withAndroidStyles(config, (config) => {
    const styles = config.modResults.resources.style;
    const appTheme = styles.find(s => s.$.name === 'AppTheme');
    if (appTheme) {
      appTheme.item.push(
        { $: { name: 'colorPrimary' }, _: '@color/colorPrimary' },
        { $: { name: 'colorPrimaryDark' }, _: '@color/colorPrimaryDark' }
      );
    }
    return config;
  });
};
