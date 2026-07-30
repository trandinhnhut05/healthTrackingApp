import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop, Line, Text as SvgText, G } from 'react-native-svg';
import { COLORS } from '../theme';

interface ChartDataItem {
  name: string;
  weight: number;
  heartRate: number;
  water: number;
}

interface CustomChartProps {
  data: ChartDataItem[];
}

export default function CustomChart({ data }: CustomChartProps) {
  const [width, setWidth] = useState(300);
  const height = 180;
  
  const paddingLeft = 35;
  const paddingRight = 15;
  const paddingTop = 15;
  const paddingBottom = 25;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  // Tim max min
  const maxWater = Math.max(...data.map(d => d.water), 2000);
  const maxHeartRate = Math.max(...data.map(d => d.heartRate), 100);
  const minHeartRate = Math.min(...data.map(d => d.heartRate), 50);

  // Generate points
  const pointsWater = data.map((d, i) => {
    const x = paddingLeft + (i * chartWidth) / (data.length - 1);
    const y = paddingTop + chartHeight - (d.water / maxWater) * chartHeight;
    return { x, y };
  });

  const pointsHeart = data.map((d, i) => {
    const x = paddingLeft + (i * chartWidth) / (data.length - 1);
    const y = paddingTop + chartHeight - ((d.heartRate - minHeartRate) / (maxHeartRate - minHeartRate || 1)) * chartHeight;
    return { x, y };
  });

  // Helper to build Path data
  const getLinePath = (points: { x: number; y: number }[]) => {
    if (points.length === 0) return '';
    return points.reduce((path, p, i) => {
      return i === 0 ? `M ${p.x} ${p.y}` : `${path} L ${p.x} ${p.y}`;
    }, '');
  };

  const getAreaPath = (points: { x: number; y: number }[]) => {
    if (points.length === 0) return '';
    const linePath = getLinePath(points);
    const first = points[0];
    const last = points[points.length - 1];
    const baseLineY = paddingTop + chartHeight;
    return `${linePath} L ${last.x} ${baseLineY} L ${first.x} ${baseLineY} Z`;
  };

  const pathWaterLine = getLinePath(pointsWater);
  const pathWaterArea = getAreaPath(pointsWater);

  const pathHeartLine = getLinePath(pointsHeart);
  const pathHeartArea = getAreaPath(pointsHeart);

  return (
    <View style={styles.container} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
      <View style={styles.legendContainer}>
        <View style={styles.legendItem}>
          <View style={[styles.legendIndicator, { backgroundColor: COLORS.cyan }]} />
          <Text style={styles.legendText}>Nước (ml)</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendIndicator, { backgroundColor: COLORS.rose }]} />
          <Text style={styles.legendText}>Nhịp tim (bpm)</Text>
        </View>
      </View>

      <Svg width={width} height={height}>
        <Defs>
          <LinearGradient id="colorWater" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor={COLORS.cyan} stopOpacity={0.3} />
            <Stop offset="100%" stopColor={COLORS.cyan} stopOpacity={0} />
          </LinearGradient>
          <LinearGradient id="colorHeart" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor={COLORS.rose} stopOpacity={0.3} />
            <Stop offset="100%" stopColor={COLORS.rose} stopOpacity={0} />
          </LinearGradient>
        </Defs>

        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => {
          const y = paddingTop + ratio * chartHeight;
          return (
            <Line
              key={index}
              x1={paddingLeft}
              y1={y}
              x2={width - paddingRight}
              y2={y}
              stroke="rgba(255, 255, 255, 0.05)"
              strokeWidth={1}
              strokeDasharray="4 4"
            />
          );
        })}

        {/* Area paths */}
        {pathWaterArea ? (
          <Path d={pathWaterArea} fill="url(#colorWater)" />
        ) : null}
        {pathHeartArea ? (
          <Path d={pathHeartArea} fill="url(#colorHeart)" />
        ) : null}

        {/* Line paths */}
        {pathWaterLine ? (
          <Path d={pathWaterLine} fill="none" stroke={COLORS.cyan} strokeWidth={2} />
        ) : null}
        {pathHeartLine ? (
          <Path d={pathHeartLine} fill="none" stroke={COLORS.rose} strokeWidth={2} />
        ) : null}

        {/* Labels X Axis */}
        {data.map((d, i) => {
          const x = paddingLeft + (i * chartWidth) / (data.length - 1);
          const y = height - 5;
          return (
            <SvgText
              key={i}
              x={x}
              y={y}
              fill={COLORS.textSecondary}
              fontSize={10}
              textAnchor="middle"
            >
              {d.name}
            </SvgText>
          );
        })}

        {/* Y Axis Labels (Left for water, Right for Heart rate - or just generic ratios) */}
        <SvgText x={2} y={paddingTop + 10} fill={COLORS.cyan} fontSize={8} textAnchor="start">
          {maxWater}
        </SvgText>
        <SvgText x={2} y={paddingTop + chartHeight} fill={COLORS.cyan} fontSize={8} textAnchor="start">
          0
        </SvgText>

        <SvgText x={width - 2} y={paddingTop + 10} fill={COLORS.rose} fontSize={8} textAnchor="end">
          {maxHeartRate}
        </SvgText>
        <SvgText x={width - 2} y={paddingTop + chartHeight} fill={COLORS.rose} fontSize={8} textAnchor="end">
          {minHeartRate}
        </SvgText>
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    width: '100%',
  },
  legendContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginBottom: 10,
    gap: 15,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendIndicator: {
    width: 10,
    height: 10,
    borderRadius: 2,
  },
  legendText: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
});
