import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../../theme/Colors';
import { Typography } from '../../theme/Layout';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { getInitials } from '../../utils';

const Avatar = ({
  name,
  size = 48,
  imageUrl,
  style,
  textStyle,
}) => {
  const initials = getInitials(name);
  const fontSize = size * 0.38;

  return (
    <View
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
        },
        style,
      ]}
    >
      {initials ? (
        <Text
          style={[
            styles.initials,
            { fontSize },
            textStyle,
          ]}
        >
          {initials}
        </Text>
      ) : (
        <Icon name="account" size={fontSize * 1.5} color={Colors.primary} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  initials: {
    color: Colors.primary,
    fontWeight: Typography.weights.semibold,
  },
});

export default Avatar;
