import React, { useEffect, useState } from 'react';
import { View, Text, Alert } from 'react-native';
import { fetchLaunchpad } from '../../APIs/APIs';
import LaunchMap from '../MapScreen/MapScreen';
import { useRoute } from "@react-navigation/native";
import type { DetailScreenRouteProp } from '../../APIs/types'
import { DetailStyle } from './DetailStyle';

export default function LaunchDetails() {
  const route = useRoute<DetailScreenRouteProp>();
  const { launch } = route.params;

  const [pad, setPad] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      if (!launch.launchpad) { setLoading(false); return; }
      try {
        const p = await fetchLaunchpad(launch.launchpad);
        setPad(p);
      } catch (e) { console.error(e); Alert.alert('Error', 'Could not load launchpad'); }
    })();
  }, [launch]);

  return (
    <View style={DetailStyle.container}>
      <View style={DetailStyle.mainSection}>
        <Text style={DetailStyle.text1}>{launch.name}</Text>
        <Text style={DetailStyle.text2}>{launch.date_utc}</Text>
      </View>

      {pad ? 
        <LaunchMap pad={pad} />
        :
        <View style={DetailStyle.footerSection}>
          <Text style={DetailStyle.text3} >No launchpad data</Text>
        </View>
      }
    </View>
  );
}
