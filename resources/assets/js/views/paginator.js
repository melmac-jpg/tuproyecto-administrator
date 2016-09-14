/**
* Class Paginator extends of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.Paginator = Backbone.View.extend({

        tagName: 'ul' ,
        className: 'pagination',
        template: _.template( ($('#pagination-tpl').html() || '') ),
        maxLen: 8,
        events: {
            'click .arrow.start-page a': 'onStartPage',
            'click .arrow.end-page a': 'onEndPage',
            'click .arrow.prev-page a': 'onPrevPage',
            'click .arrow.next-page a': 'onNextPage',
            'click li:not(.arrow) a': 'onGetPage'
        },

        /**
        * Constructor Method
        */
        initialize: function(){

            if( ! Backbone.PageableCollection.prototype.isPrototypeOf(this.collection) )
                return;

            //Init Attributes
            this.data = {};
            if( _.isObject(this.attributes.data) )
                this.data = _.extend(this.data, this.attributes.data);

            // Events Listener
            // this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.render );
            this.listenTo( this.collection, 'sync', this.responseServer );
        },


        /*
        * Render View Element
        */
        render: function () {

            var items = this.buildItems();
            var attributes = { items: items };
            this.$el.html( this.template(attributes) );

            this.$el.find('li.arrow').removeClass('unavailable')
                                     .find('a').removeClass('disabled');

            if( this.collection.state.firstPage == this.collection.state.currentPage ){
                this.$el.find('li.arrow.prev-page, li.arrow.start-page').addClass('unavailable')
                                                   .find('a').addClass('disabled');
            }
            if( this.collection.state.lastPage == this.collection.state.currentPage ){
                this.$el.find('li.arrow.next-page, li.arrow.end-page').addClass('unavailable')
                                                   .find('a').addClass('disabled');
            }

            return this;
        },

        /**
        * to calculate split on pagination
        */
        calSplit: function (start) {

            var splitAt = [],
                len = this.collection.state.totalPages,
                maxLen1_2 = Math.floor(this.maxLen/2),
                startPag = 0;
                maxLen1_2End = len - maxLen1_2;

            splitAt[0] = maxLen1_2;
            startPag = this.collection.state.currentPage - maxLen1_2 > 0 ? this.collection.state.currentPage - maxLen1_2 : 0;

            if( this.collection.state.currentPage >= maxLen1_2 ){
                splitAt[0] = this.collection.state.currentPage + 1;
            }
            splitAt[1] = maxLen1_2End;

            return {
                'startPag': startPag,
                'splitAt': splitAt
            };
        },

        /**
        * build pagination items object
        */
        buildItems: function () {
            // console.log( this.collection.state );
            var items = new Array(),
                startPag = 0,
                splitAt = [0,0],
                flagHellip = true;

            confPagination = this.calSplit();
            startPag = confPagination.startPag; 
            splitAt = confPagination.splitAt;

            for (var i=startPag, len=this.collection.state.totalPages; i < len; i++) {

                if( i > splitAt[0] && i <= splitAt[1] ){

                    if( flagHellip ){ 
                        items.push({
                            indx: '',
                            title: '...',
                            classes: 'unavailable'
                        });
                        flagHellip = false;
                    }
                    continue;
                }

                items.push({
                    indx: i,
                    title: i+1,
                    classes: this.collection.state.currentPage == i ? 'current' : ''
                });
            }

            return items;
        },

        // response server
        responseServer: function (collection, resp, opts) {
            // body...
        },

        /**
        * event to fetch start page
        */
        onStartPage: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.collection.getFirstPage({reset:true, data: this.data});
        },

        /**
        * event to fetch end page
        */
        onEndPage: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.collection.getLastPage({reset:true, data: this.data});
        },

        /**
        * event to fetch the previous page
        */
        onPrevPage: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var _this = this,
                $link = $(e.currentTarget);

            if(this.collection.state.currentPage > this.collection.state.firstPage){
                this.collection.getPreviousPage({reset:true, data: this.data});
            }
        },

        /**
        * event to fetch the next page
        */
        onNextPage: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var _this = this,
                $link = $(e.currentTarget);

            if(this.collection.state.currentPage < this.collection.state.lastPage){
                this.collection.getNextPage({reset:true, data: this.data});
            }
        },

        /**
        * event to fecth a page
        */
        onGetPage: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var indx = $(e.currentTarget).attr('href').replace(/^#/, '');

            this.collection.getPage(parseInt(indx), {reset: true, data: this.data});
        }

    });

})(jQuery, this, this.document);
