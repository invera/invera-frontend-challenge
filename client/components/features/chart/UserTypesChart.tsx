'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useUserTypes } from '@/lib/hooks/useUserTypes'
import { RadialBar, RadialBarChart } from 'recharts'
import {
  ChartConfig,
  ChartContainer,
} from '@/components/ui/chart'
import { formatNumber } from '@/lib/utils/formatters'

const chartConfig = {
  visitors: {
    label: 'Users',
  },
  organic: {
    label: 'Organic',
    color: '#3B82F6',
  },
  social: {
    label: 'Social',
    color: '#8B5CF6',
  },
  direct: {
    label: 'Direct',
    color: '#10B981',
  },
} satisfies ChartConfig

export function UserTypesChart() {
  const { data: userTypes, isLoading } = useUserTypes()

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold">Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-8 items-center">
            <div className="flex items-center justify-center">
              <div className="h-48 w-48 rounded-full bg-muted animate-pulse"></div>
            </div>
            <div className="space-y-3">
              <div className="h-4 w-32 rounded bg-muted animate-pulse"></div>
              <div className="h-4 w-32 rounded bg-muted animate-pulse"></div>
              <div className="h-4 w-32 rounded bg-muted animate-pulse"></div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  const chartData = userTypes?.map((item) => {
    const config = chartConfig[item.type.toLowerCase() as keyof typeof chartConfig]
    return {
      type: item.type.toLowerCase(),
      value: item.value,
      fill: (config && 'color' in config) ? config.color : '#3B82F6',
    }
  }) || []

  const totalValue = chartData.reduce((sum, item) => sum + item.value, 0)

  return (
    <Card className="hover-lift animate-slide-in">
      <CardHeader>
        <CardTitle className="text-base font-semibold">Statistics</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="flex items-center justify-center">
            <div className="relative">
              <ChartContainer
                config={chartConfig}
                className="mx-auto aspect-square h-[220px] w-[220px]"
              >
                <RadialBarChart
                  data={chartData}
                  innerRadius={70}
                  outerRadius={105}
                  startAngle={90}
                  endAngle={450}
                >
                  <RadialBar dataKey="value" background cornerRadius={10} />
                </RadialBarChart>
              </ChartContainer>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-3xl font-bold">{formatNumber(totalValue * 1000)}</div>
                  <div className="text-xs text-muted-foreground">users</div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start">
            <div className="space-y-4 w-full max-w-[200px]">
              {userTypes?.map((item) => {
                const config = chartConfig[item.type.toLowerCase() as keyof typeof chartConfig]
                const color = (config && 'color' in config) ? config.color : '#3B82F6'
                return (
                  <div key={item.type} className="flex items-center justify-between gap-8">
                    <div className="flex items-center gap-2">
                      <div
                        className="h-3 w-3 rounded-full flex-shrink-0"
                        style={{ backgroundColor: color }}
                      ></div>
                      <span className="text-sm text-muted-foreground">{item.type}</span>
                    </div>
                    <span className="text-sm font-semibold">{item.value}%</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

