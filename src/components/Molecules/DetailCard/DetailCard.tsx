import React from "react";
import Heading from "../../Atoms/Heading/Heading";
import {
  Card,
  Content,
  Row,
  EmptyState,
  SkeletonRow,
} from "./DetailCard.styles";
import type { DetailCardProps } from "./DetailCard.types";

const DetailCard: React.FC<DetailCardProps> = ({
  title,
  items,
  columns = 1,
  variant = "default",
  renderItem,
  isLoading = false,
  emptyText = "No details available",
  cardStyle,
  rowStyle,
  headerStyle,
  labelStyle,
  valueStyle,
}) => {
  return (
    <Card variant={variant} style={cardStyle}>
      {title && <Heading label={title} variant="h3" headingStyle={headerStyle}/>}

      {isLoading && (
        <>
          {[1, 2, 3].map(i => (
            <SkeletonRow key={i} />
          ))}
        </>
      )}

      {!isLoading && !items.length && (
        <EmptyState>{emptyText}</EmptyState>
      )}

      {!isLoading && items.length > 0 && (
        <Content columns={columns}>
          {items.map((item, idx) =>
            renderItem ? (
              <React.Fragment key={idx}>
                {renderItem(item, idx)}
              </React.Fragment>
            ) : (
              <Row key={idx} style={rowStyle}>
                <span className="label" style={labelStyle}>
                  {item.label}:
                </span>
                <span className="value" style={valueStyle}>
                  {item.value}
                </span>
              </Row>
            )
          )}
        </Content>
      )}
    </Card>
  );
};

export default DetailCard;

