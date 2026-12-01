
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import {SvgUri} from 'react-native-svg';

const AppHeader = () => {
  return (
    <View style={styles.header}>
      <View style={styles.logo}>
        <SvgUri
          width={24}
          height={24}
          uri="https://www.svgrepo.com/show/491589/checkmark-double.svg"
        />
      </View>
      <View>
        <Text style={styles.title}>
          To-Do List
        </Text>

        <Text style={styles.subtitle}>
          Organize your tasks,{"\n"}
          get more done!
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    marginTop: 25,
    marginBottom: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },

  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#17172E',
  },

  subtitle: {
    fontSize: 16,
    color: '#77778F',
    marginTop: 8,
    lineHeight: 24,
  },

  logo: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#ECEAFF',
    justifyContent: 'center',
    alignItems: 'center',
  },

});

export default AppHeader;
