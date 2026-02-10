import React from "react";

export interface DetailItem {
  label: React.ReactNode;
  value: React.ReactNode;
}

export type CardVariant = "default" | "outlined" | "elevated";

export interface DetailCardProps {
  title?: string;

  items: DetailItem[];

  columns?: 1 | 2 | 3;

  variant?: CardVariant;

  renderItem?: (item: DetailItem, index: number) => React.ReactNode;

  isLoading?: boolean;

  emptyText?: string;

  cardStyle?: React.CSSProperties;
  rowStyle? : React.CSSProperties;
  headerStyle?: React.CSSProperties;
  labelStyle?: React.CSSProperties;
  valueStyle?: React.CSSProperties;
}
