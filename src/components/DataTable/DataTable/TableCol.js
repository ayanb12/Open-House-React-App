import React, { memo, useRef, useEffect } from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { Cell } from './Cell';
import { useTableContext } from './DataTableContext';
import NativeSortIcon from '../icons/NativeSortIcon';

const TableColStyle = styled(Cell)`
  ${(props) => props.column.button && 'text-align: center'};
`;

const ColumnSortable = styled.div`
  display: inline-flex;
  align-items: center;
  text-align: center;
  height: 100%;
  line-height: 1;
  user-select: none;

  ${(props) =>
    props.sortActive
      ? props.theme.headCells.activeSortStyle
      : props.theme.headCells.inactiveSortStyle};

  span.__rdt_custom_sort_icon__ {
    i,
    svg {
      ${(props) => (props.sortActive ? 'opacity: 1' : 'opacity: 0')};
      color: inherit;
      font-size: 18px !important;
      height: 18px !important;
      width: 18px !important;
      backface-visibility: hidden;
      transform-style: preserve-3d;
      transition-duration: 125ms;
      transition-property: transform;
    }

    &.asc i,
    &.asc svg {
      transform: rotate(180deg);
    }
  }

  &:hover {
    ${({ column }) => column.sortable && 'cursor: pointer'};
    ${({ column, theme }) => column.sortable && theme.headCells.activeStyle};

    span,
    span.__rdt_custom_sort_icon__ * {
      ${({ sortActive, column }) =>
        !sortActive && column.sortable && 'opacity: 1'};
    }
  }
`;

const TableCol = ({ column, sortIcon, filter }) => {
  const {
    dispatch,
    pagination,
    paginationServer,
    sortColumn,
    sortDirection,
    sortServer,
    selectableRowsVisibleOnly,
    persistSelectedOnSort,
  } = useTableContext();

  if (column.omit) {
    return null;
  }

  const handleSortChange = () => {
    if (column.sortable) {
      let direction = sortDirection;
      // change sort direction only if sortColumn (currently selected column) is === the newly clicked column
      // otherwise, retain sort direction if the column is switched
      if (sortColumn === column.selector) {
        direction = sortDirection === 'asc' ? 'desc' : 'asc';
      }

      dispatch({
        type: 'SORT_CHANGE',
        sortDirection: direction,
        sortColumn: column.selector,
        sortServer,
        selectedColumn: column,
        pagination,
        paginationServer,
        visibleOnly: selectableRowsVisibleOnly,
        persistSelectedOnSort,
      });
    }
  };

  const handleFilterChange = (e) => {
    console.log('val', e);

    dispatch({
      type: 'FILTER_CHANGE',
      filterColumn: column.selector,
      filterValue: e.toLowerCase(),
      selectedColumn: column,
      pagination,
      visibleOnly: selectableRowsVisibleOnly,
    });
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleSortChange();
    }
  };

  const renderNativeSortIcon = (sortActive) => (
    <NativeSortIcon
      column={column}
      sortActive={sortActive}
      sortDirection={sortDirection}
    />
  );

  const renderCustomSortIcon = () => (
    <span className={[sortDirection, '__rdt_custom_sort_icon__'].join(' ')}>
      {sortIcon}
    </span>
  );

  const sortActive = column.sortable && sortColumn === column.selector;
  const nativeSortIconLeft = column.sortable && !sortIcon && !column.right;
  const nativeSortIconRight = column.sortable && !sortIcon && column.right;
  const customSortIconLeft = column.sortable && sortIcon && !column.right;
  const customSortIconRight = column.sortable && sortIcon && column.right;

  return (
    <TableColStyle
      className="rdt_TableCol"
      column={column} // required by Cell.js
      head>
      {column.name && (
        <ColumnSortable
          id={`column-${column.selector}`}
          role="button"
          aria-pressed={sortActive}
          tabIndex={0}
          className="rdt_TableCol_Sortable"
          onClick={filter ? null : handleSortChange}
          onKeyPress={!filter ? handleKeyPress : null}
          sortActive={sortActive}
          column={column}>
          {!filter && customSortIconRight && renderCustomSortIcon()}
          {!filter && nativeSortIconRight && renderNativeSortIcon(sortActive)}
          <div style={{ display: 'flex' }}>
            {filter &&
            column.selector !== 'ttl_col' &&
            column.selector !== 'ttl_oh_shr' &&
            column.selector !== 'ttl_part_shr' &&
            column.selector !== 'ttl_disp' &&
            column.selector !== 'pen_disp' &&
            column.selector !== 'ttl_gst' &&
            column.selector !== 'tran_fees' &&
            column.selector !== 'button' &&
            column.selector !== 'action' &&
            column.selector !== 'check' ? (
              <>
                <input
                  type="text"
                  className="rdt_TableCol_filter"
                  id={column.selector}
                  placeholder={`Filter by ${column.name}`}
                  onKeyPress={(e) => handleFilterChange(e.target.value)}
                  style={{ width: '105px', marginLeft: '-10px' }}
                />
                <button
                  title="clear filter"
                  style={{ width: '20px' }}
                  onClick={() => {
                    document.getElementById(column.selector).value = '';
                    handleFilterChange('');
                  }}>
                  X
                </button>
              </>
            ) : (
              column.name
            )}
          </div>
          {!filter && customSortIconLeft && renderCustomSortIcon()}
          {!filter && nativeSortIconLeft && renderNativeSortIcon(sortActive)}
        </ColumnSortable>
      )}
    </TableColStyle>
  );
};

TableCol.propTypes = {
  column: PropTypes.object.isRequired,
  sortIcon: PropTypes.oneOfType([PropTypes.bool, PropTypes.object]).isRequired,
};

export default TableCol;
