import LRDetailCard from './LRDetailCard';

function GoodsDetails({ lr }) {
  const goodsRows = lr.details?.goods || [];

  return (
    <div className="lr-detail-card goods-detail-card">
      <h3>Goods Details</h3>
      {goodsRows.length > 0 ? (
        <div className="goods-detail-list">
          {goodsRows.map((goods, index) => (
            <div className="goods-detail-row" key={index}>
              <strong>Goods {index + 1}</strong>
              <dl>
                <div><dt>Packages</dt><dd>{goods.packages || '-'}</dd></div>
                <div><dt>Description</dt><dd>{goods.description || '-'}</dd></div>
                <div><dt>Weight</dt><dd>{goods.weight || '-'}</dd></div>
                <div><dt>Rate</dt><dd>{goods.rate || '-'}</dd></div>
              </dl>
            </div>
          ))}
        </div>
      ) : (
        <p className="goods-empty">No goods details</p>
      )}
      <div className="goods-freight-total">
        <span>Freight Amount</span>
        <strong>{lr.freight}</strong>
      </div>
    </div>
  );
}

export default GoodsDetails;
