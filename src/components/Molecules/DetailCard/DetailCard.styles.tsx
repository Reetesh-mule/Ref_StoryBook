import styled, { css } from "styled-components";
import type { CardVariant } from "./DetailCard.types";

export const Card = styled.div<{ variant: CardVariant }>`
  padding: 20px;
  border-radius: 12px;
  background: #fff;

  ${({ variant }) =>
    variant === "outlined" &&
    css`
      border: 1px solid #e0e0e0;
    `}

  ${({ variant }) =>
    variant === "elevated" &&
    css`
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
    `}

  ${({ variant }) =>
    variant === "default" &&
    css`
      border: 1px solid #f0f0f0;
    `}
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
`;

export const Content = styled.div<{ columns: number }>`
  display: grid;
  grid-template-columns: repeat(${p => p.columns}, 1fr);
  gap: 10px 16px;
`;

export const Row = styled.div`
  font-size: 14px;
  line-height: 1.4;

  .label {
    font-weight: 600;
    color: #333;
  }

  .value {
    margin-left: 6px;
    color: #666;
  }
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 24px;
  color: #999;
  font-size: 14px;
`;

export const SkeletonRow = styled.div`
  height: 14px;
  border-radius: 6px;
  background: linear-gradient(
    90deg,
    #eee 25%,
    #f5f5f5 37%,
    #eee 63%
  );
  animation: shimmer 1.4s infinite linear;
  margin-bottom: 10px;

  @keyframes shimmer {
    0% {
      background-position: -400px 0;
    }
    100% {
      background-position: 400px 0;
    }
  }
`;
